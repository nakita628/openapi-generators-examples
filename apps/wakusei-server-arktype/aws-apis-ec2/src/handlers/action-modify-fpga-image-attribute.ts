import { os } from '@orpc/server'
import { type } from 'arktype'
import { LoadPermissionListRequestSchema, StringSchema } from '../components'

export const getActionModifyFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyFpgaImageAttribute',
    description: 'Modifies the specified attribute of the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      FpgaImageId: type('string'),
      'Attribute?': type("'description' | 'name' | 'loadPermission' | 'productCodes'"),
      'OperationType?': type("'add' | 'remove'"),
      'UserId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'UserGroup?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ProductCode?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'LoadPermission?': type({
        'Add?': type(LoadPermissionListRequestSchema).and(
          type('unknown').describe('The load permissions to add.'),
        ),
        'Remove?': type(LoadPermissionListRequestSchema).and(
          type('unknown').describe('The load permissions to remove.'),
        ),
      }).describe('Describes modifications to the load permissions of an Amazon FPGA image (AFI).'),
      'Description?': type('string'),
      'Name?': type('string'),
      Action: type("'ModifyFpgaImageAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyFpgaImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyFpgaImageAttribute',
    description: 'Modifies the specified attribute of the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyFpgaImageAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
