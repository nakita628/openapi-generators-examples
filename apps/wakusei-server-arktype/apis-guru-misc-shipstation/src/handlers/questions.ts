import { os } from '@orpc/server'
import { type } from 'arktype'

export const getQuestions = os
  .route({ method: 'GET', path: '/questions', summary: 'List All Questions' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuestions = os
  .route({
    method: 'POST',
    path: '/questions',
    summary: 'Create a New Question',
    description:
      'You may create your own question using this action. It takes a JSON\nobject containing a question and a collection of answers in the\nform of choices.',
    successStatus: 201,
  })
  .input(type({ 'choices?': 'string[]', 'question?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
