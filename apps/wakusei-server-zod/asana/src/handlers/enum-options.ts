import { os } from '@orpc/server'
import * as z from 'zod'
import { EnumOptionSchema } from '../components'

export const putEnumOptionsEnumOptionGid = os
  .route({
    method: 'PUT',
    path: '/enum_options/{enum_option_gid}',
    tags: ['Custom fields'],
    summary: 'Update an enum option',
    description:
      '<b>Required scope: </b><code>custom_fields:write</code>\n\nUpdates an existing enum option. Enum custom fields require at least one enabled enum option.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the full record of the updated enum option.',
    successDescription: 'Successfully updated the specified custom field enum.',
  })
  .input(
    z.object({
      enum_option_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'enabled', 'name'])),
          ),
        )
        .exactOptional(),
      data: EnumOptionSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EnumOptionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
