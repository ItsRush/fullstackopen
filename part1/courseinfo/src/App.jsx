const Header = () => {
  return(
    <div>
      <h1>Web development curriculum</h1>
    </div>
  )
}

const Parts = ({part}) => {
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

const Course = ({courses}) => {
  return (
    <>
      <Header courses={courses} />
      <Content courses={courses} />
    </>
  )
}

const Total = ({course}) => {
  return(
    <p>total of {course.parts.reduce((sum,part) => { return sum + part.exercises},0)} exercises </p>
  )
}

const App = () => {
  const courses = [
    {
      name: 'Half Stack application development',
      id: 1,
      parts: [
        {
          name: 'Fundamentals of React',
          exercises: 10,
          id: 1
        },
        {
          name: 'Using props to pass data',
          exercises: 7,
          id: 2
        },
        {
          name: 'State of a component',
          exercises: 14,
          id: 3
        },
        {
          name: 'Redux',
          exercises: 11,
          id: 4
        }
      ]
    }, 
    {
      name: 'Node.js',
      id: 2,
      parts: [
        {
          name: 'Routing',
          exercises: 3,
          id: 1
        },
        {
          name: 'Middlewares',
          exercises: 7,
          id: 2
        }
      ]
    }
  ]

  return (
    <>
      <Course courses={courses} />
    </>
  )
}

export default App