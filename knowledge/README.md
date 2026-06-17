# Knowledge Documents

Drop `.txt`, `.md`, or `.pdf` files in this folder.

The chatbot reads this folder when it starts. To reload documents without restarting, send the running process a SIGHUP signal:

```sh
kill -HUP <pid>
```

Large combined document content is trimmed according to `knowledge.max_chars` in `config.yaml`.
