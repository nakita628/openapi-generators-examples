import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(
    z
      .object({
        choices: z.array(z.string()).exactOptional(),
        question: z.string().exactOptional(),
      })
      .meta({
        examples: [
          {
            choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
            question: 'Favourite programming language?',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
