import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
    .input(type({ 'choices?': 'string[]', 'question?': 'string' })),
}
