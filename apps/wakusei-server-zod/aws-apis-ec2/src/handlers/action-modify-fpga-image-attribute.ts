import { os } from '@orpc/server'
import * as z from 'zod'
import { LoadPermissionListRequestSchema, StringSchema } from '../components'

export const getActionModifyFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyFpgaImageAttribute',
    description: 'Modifies the specified attribute of the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      FpgaImageId: z.string(),
      Attribute: z.enum(['description', 'name', 'loadPermission', 'productCodes']).exactOptional(),
      OperationType: z.enum(['add', 'remove']).exactOptional(),
      UserId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      UserGroup: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      ProductCode: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      LoadPermission: z
        .object({
          Add: z
            .intersection(
              LoadPermissionListRequestSchema,
              z.any().meta({ description: 'The load permissions to add.' }),
            )
            .exactOptional(),
          Remove: z
            .intersection(
              LoadPermissionListRequestSchema,
              z.any().meta({ description: 'The load permissions to remove.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
        })
        .exactOptional(),
      Description: z.string().exactOptional(),
      Name: z.string().exactOptional(),
      Action: z.literal('ModifyFpgaImageAttribute'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('ModifyFpgaImageAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
