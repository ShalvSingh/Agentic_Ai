from typing import Optional

from pydantic import BaseModel, Field, ConfigDict

class File(BaseModel):
    path: str = Field(description="The path to the file to be created or modified")
    purpose: str = Field(description="The purpose of the file, e.g. 'main application logic', 'data processing module', etc.")



class Plan(BaseModel):
    name: str = Field(description="The name of app to be built")
    description: str = Field(description = "A online description of the app to be built, eg. 'A web application for managing personal finances' ")
    techstack: str = Field(description="The tech stack to be used for the app , eg. 'python', 'javascript', 'react', 'flask', etc . ")
    features: list[str] = Field(description="A list of features that the app should have , eg. 'user authentication', 'data visualization', etc. '")
    files: list[File] = Field(description="A list of files to be created , each with a 'path' and 'purpose'")

class ImplementationTask(BaseModel):
    filepath: str = Field(description="The path to the file to be created or modified")
    task_description: str = Field("A detailed description of the task to be performed on the file , e.g. 'add user")

class TaskPlan(BaseModel):
    implementation_steps: list[ImplementationTask] = Field(description="A list of steps to be taken to implement the task")
    # because of this model line i can add any element
    model_config = ConfigDict(extra="allow")

class CoderState(BaseModel):
    task_plan: TaskPlan = Field(description="The plan for the task to be implemented")
    current_step_index: int = Field(0, description= "The index of the current step in the implementation steps")
    current_file_content: Optional[str] = Field(None, description= "The content of the current file currently being edited or created")






