import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postCheckSpelling: oc
    .route({
      method: 'POST',
      path: '/check_spelling',
      summary: 'Check Spelling (Russian)',
      description: 'Check Spelling (Russian)',
    })
    .input(type({ 'lang_code?': 'string', 'text?': 'string' })),
}
