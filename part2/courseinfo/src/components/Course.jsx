const Header = () =>{
  return(
    <h1>Web development curriculum</h1>
  )
}

const Parts = ({part}) =>{
  return(
    <li>{part.name} {part.exercises}</li>
  )
}
const Content = ({courses}) => {
  return (
    <ul>
      {courses.map(course => (
        <div key = {course.id}>
          <h2>{course.name}</h2>
          <ul>
            {course.parts.map(part => (
              <Parts key={part.id} part={part} />
            ))}
          </ul>
          <Total course={course} />
        </div>
      ))}
    </ul>
  )
}

const Total = ({course}) =>{
  return (
    <p>total of {course.parts.reduce((sum,part) => {return sum+part.exercises},0)} exercises</p>
  )
}
const Course = ({courses})=>{
  return(
    <>
    <Header />
    <Content courses={courses} />
    </>
  )
}


export default Course