from sentence_transformers import SentenceTransformer

class TextEmbedder:
    def __init__(self):
        self.model = SentenceTransformer("all-mpnet-base-v2")

    def embed(self, text):
        return self.model.encode(text)
