import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  post: oc
    .route({
      method: 'POST',
      path: '/',
      description:
        'This operation has a `requestBody` with a `readOnly` and a `writeOnly` property, as well as a response with the same. `writeOnly` properties should show up in the form and `readOnly` properties should show up in response examples.',
    })
    .input(type({ 'id?': 'string', 'propWithReadOnly?': 'string', 'propWithWriteOnly?': 'string' }))
    .output(
      type({ 'id?': 'string', 'propWithReadOnly?': 'string', 'propWithWriteOnly?': 'string' }),
    ),
}
