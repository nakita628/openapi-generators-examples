import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      enum_option_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['color', 'enabled', 'name'])),
        ),
      ),
      data: v.optional(EnumOptionSchema),
    }),
  )
  .output(v.partial(v.object({ data: EnumOptionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
