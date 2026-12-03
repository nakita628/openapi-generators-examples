import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  post: oc
    .route({
      method: 'POST',
      path: '/',
      description:
        'This operation has a `requestBody` with a `readOnly` and a `writeOnly` property, as well as a response with the same. `writeOnly` properties should show up in the form and `readOnly` properties should show up in response examples.',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
        propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().exactOptional(),
        propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
        propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
      }),
    ),
}
