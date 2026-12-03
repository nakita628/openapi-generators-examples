import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getQuestions: oc.route({ method: 'GET', path: '/questions', summary: 'List All Questions' }),
  postQuestions: oc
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
    ),
}
