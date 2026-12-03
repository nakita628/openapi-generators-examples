import { os } from '@orpc/server'
import { type } from 'arktype'
import { JournalInstructionSchema } from '../components'

export const getJournalInstructionJournalInstructionId = os
  .route({
    method: 'GET',
    path: '/JournalInstruction/{JournalInstructionId}',
    tags: ['Journals'],
    summary: 'Gets the Journal instructions template for the application',
    description: 'Retrurns the specified journal instruction from the application',
    successDescription: 'The journal instruction object.',
  })
  .input(type({ JournalInstructionId: type('string') }))
  .output(JournalInstructionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJournalInstructionJournalInstructionId = os
  .route({
    method: 'PUT',
    path: '/JournalInstruction/{JournalInstructionId}',
    tags: ['Journals'],
    summary: 'Update a Journal Instruction template',
    description: 'Updates the existing specified Journal instruction template object',
    successDescription: 'The journal instruction object.',
  })
  .input(type({ JournalInstructionId: type('string') }))
  .output(JournalInstructionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJournalInstructionJournalInstructionId = os
  .route({
    method: 'DELETE',
    path: '/JournalInstruction/{JournalInstructionId}',
    tags: ['Journals'],
    summary: 'Deletes a Journal instruction template',
    description: 'Delete the specified Journal instruction template object',
    successStatus: 204,
  })
  .input(type({ JournalInstructionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
