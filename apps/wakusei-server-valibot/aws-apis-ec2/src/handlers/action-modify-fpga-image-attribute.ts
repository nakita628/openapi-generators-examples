import { os } from '@orpc/server'
import * as v from 'valibot'
import { LoadPermissionListRequestSchema, StringSchema } from '../components'

export const getActionModifyFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyFpgaImageAttribute',
    description: 'Modifies the specified attribute of the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      FpgaImageId: v.string(),
      Attribute: v.optional(v.picklist(['description', 'name', 'loadPermission', 'productCodes'])),
      OperationType: v.optional(v.picklist(['add', 'remove'])),
      UserId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      UserGroup: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      ProductCode: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      LoadPermission: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Add: v.intersect([
                LoadPermissionListRequestSchema,
                v.pipe(v.any(), v.description('The load permissions to add.')),
              ]),
              Remove: v.intersect([
                LoadPermissionListRequestSchema,
                v.pipe(v.any(), v.description('The load permissions to remove.')),
              ]),
            }),
          ),
          v.description(
            'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
          ),
        ),
      ),
      Description: v.optional(v.string()),
      Name: v.optional(v.string()),
      Action: v.literal('ModifyFpgaImageAttribute'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({ Action: v.literal('ModifyFpgaImageAttribute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
