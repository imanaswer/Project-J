from fastapi import HTTPException, status

class Pagination:
    def __init__(self, skip: int = 0, limit: int = 20):
        if limit > 100:
            raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="limit must be ≤ 100")
        self.skip  = skip
        self.limit = limit
