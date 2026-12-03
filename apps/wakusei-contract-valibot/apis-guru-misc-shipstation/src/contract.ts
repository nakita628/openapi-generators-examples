import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.pipe(
        v.partial(v.object({ choices: v.array(v.string()), question: v.string() })),
        v.metadata({
          examples: [
            {
              choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
              question: 'Favourite programming language?',
            },
          ],
        }),
      ),
    ),
}
