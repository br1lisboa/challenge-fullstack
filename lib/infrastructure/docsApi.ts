import { Doc } from "../domain/Doc";

export class DocsApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);

    this.name = "DocsApiError";
  }
}

export const fetchDocs = async (signal?: AbortSignal): Promise<Doc[]> => {
  const res = await fetch("/api/docs", { signal });

  if (!res.ok) {
    throw (new DocsApiError(`Failed to load docs ${res.status}`), res.status);
  }

  return res.json();
};
