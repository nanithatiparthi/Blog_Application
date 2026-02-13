from pydantic import BaseModel

class BlogCreate(BaseModel):
    title: str
    content: str

class BlogOut(BlogCreate):
    id: int

    class Config:
        from_attributes = True

