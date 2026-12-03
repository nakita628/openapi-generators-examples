import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteTasksTaskId = os.deleteTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTasksTaskIdClientTaskPONumber = os.putTasksTaskIdClientTaskPONumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksTaskIdContacts = os.getTasksTaskIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTasksTaskIdContacts = os.putTasksTaskIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskIdCustomFields = os.getTasksTaskIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTasksTaskIdCustomFields = os.putTasksTaskIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksTaskIdDates = os.getTasksTaskIdDates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTasksTaskIdDates = os.putTasksTaskIdDates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskIdFiles = os.getTasksTaskIdFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTaskIdFilesInput = os.postTasksTaskIdFilesInput.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksTaskIdInstructions = os.getTasksTaskIdInstructions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTasksTaskIdInstructions = os.putTasksTaskIdInstructions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTasksTaskIdName = os.putTasksTaskIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskIdProgress = os.getTasksTaskIdProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTaskIdStart = os.postTasksTaskIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
