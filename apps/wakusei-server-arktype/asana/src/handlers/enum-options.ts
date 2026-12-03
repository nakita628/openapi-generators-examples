import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      enum_option_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'enabled' | 'name'").array(),
        ),
      ),
      'data?': EnumOptionSchema,
    }),
  )
  .output(type({ 'data?': EnumOptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
