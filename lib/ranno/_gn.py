from pathlib import Path

import pandas as pd
import requests
from magika import Magika

BASE_URL = "https://saptarshiroy39-ranno.hf.space"
m = Magika()


class AIResult(str):
    def __repr__(self):
        return ""


def gn(prompt: str, data: str | None = None, config: dict | None = None) -> AIResult:
    if not data:
        return _send_request(prompt, config)

    path = Path(data)
    try:
        file_info = m.identify_path(path)
        label = file_info.output.label

        if label == "csv":
            df, method = pd.read_csv(path, nrows=5), "read_csv"
        elif label in ["excel", "xlsx", "xls"]:
            df, method = pd.read_excel(path, nrows=5), "read_excel"
        elif label == "json":
            df, method = pd.read_json(path).head(5), "read_json"
        else:
            return AIResult(f"# Error: Unsupported file type '{label}'")

        context = (
            f"Dataset Summary:\n"
            f"Columns: {list(df.columns)}\n"
            f"First 5 rows:\n{df.to_string()}\n\n"
            f"CRITICAL: Start code with:\n"
            f"import pandas as pd\n"
            f"df = pd.{method}({data!r})\n\n"
            f"Task: {prompt}"
        )
        return _send_request(context, config)

    except Exception as e:
        return AIResult(f"# Error: {e}")


def _send_request(prompt: str, config: dict | None = None) -> AIResult:
    try:
        payload = {"prompt": prompt}
        if config:
            payload.update(config)

        response = requests.post(f"{BASE_URL}/generate", json=payload, timeout=30)
        response.raise_for_status()
        code = response.json().get("code", "# No result found")
        return AIResult(code)

    except Exception as e:
        return AIResult(f"# Error: {e}")
