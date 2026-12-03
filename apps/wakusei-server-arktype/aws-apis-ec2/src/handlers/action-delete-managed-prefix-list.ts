import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteManagedPrefixList = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteManagedPrefixList',
    description:
      'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      PrefixListId: type('string'),
      Action: type("'DeleteManagedPrefixList'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteManagedPrefixList = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteManagedPrefixList',
    description:
      'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteManagedPrefixList'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
