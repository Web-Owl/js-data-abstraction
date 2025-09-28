import _ from 'lodash'

// BEGIN (write your solution here)
const createTask = (description, tags = []) => {
  const uniqueTags = new Set(tags)
  const newTask = {
    id: _.uniqueId(),
    description,
    completed: false,
    tags: [...uniqueTags],
  }
  return newTask
}

const addTask = (tasks, task) => [...tasks, task]

const addTagToTask = (tasks, taskId, tag) => tasks
  .map((t) => {
    if (t.id === taskId) {
      if (!t.tags.includes(tag)) {
        return {
          ...t,
          tags: [...t.tags, tag],
        }
      }
    }

    return t
  })

const removeTagFromTask = (tasks, taskId, tag) => tasks
  .map((t) => {
    if (t.id === taskId) {
      return {
        ...t,
        tags: t.tags.filter(currTag => currTag !== tag),
      }
    }
    return t
  })

const markTaskCompleted = (tasks, taskId) => tasks.map((t) => {
  if (t.id === taskId) {
    return {
      ...t,
      completed: true,
    }
  }
  return t
})

const filterTasksByTags = (tasks, filterTags = []) => {
  if (filterTags.length === 0) {
    return tasks
  }

  return tasks
    .filter(task => filterTags.every(tag => task.tags.includes(tag)))
}
// END

export {
  createTask,
  addTask,
  addTagToTask,
  removeTagFromTask,
  markTaskCompleted,
  filterTasksByTags,
}

let tasks = []
const task1 = createTask('Task 1', ['tag1', 'tag2', 'tag2'])
const task2 = createTask('Task 2', ['tag1', 'tag2', 'tag2'])
// => {
//      id: 1,
//      description: 'Task 1',
//      completed: false,
//      tags: ['tag1', 'tag2']
//    }

tasks = addTask(tasks, task1)
tasks = addTask(tasks, task2)
// console.log(tasks);
// => [
//      { id: 1, description: 'Task 1', completed: false, tags: ['tag1', 'tag2'] },
//    ]
addTagToTask(tasks, 1, 'tag3')
removeTagFromTask(tasks, 1, 'tag1')
markTaskCompleted(tasks, 1)
// console.log(tasks);



filterTasksByTags(tasks, 'tag5') // [];
console.log(filterTasksByTags(tasks, 'tag2') )