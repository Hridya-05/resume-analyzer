from ingest import collection

question = input("Ask about your resume: ")

if collection.count() == 0:
    print("No resume found. Run ingest.py first.")

else:
    results = collection.query(
        query_texts=[question],
        n_results=min(3, collection.count()),
        where={"source": "sample_resume.pdf"}
    )

    for text, info in zip(
        results["documents"][0],
        results["metadatas"][0]
    ):
        print("\n---", info["source"],
              "| Page", info["page"], "---")
        print(text[:500])