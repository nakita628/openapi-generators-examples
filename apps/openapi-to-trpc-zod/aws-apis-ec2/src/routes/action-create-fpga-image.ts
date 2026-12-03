import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateFpgaImageRouter = t.router({
  getActionCreateFpgaImage: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InputStorageLocation: z
          .object({
            Bucket: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the S3 bucket.' }),
              )
              .exactOptional(),
            Key: z
              .intersection(StringSchema, z.any().meta({ description: 'The key.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes a storage location in Amazon S3.' }),
        LogsStorageLocation: z
          .object({
            Bucket: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the S3 bucket.' }),
              )
              .exactOptional(),
            Key: z
              .intersection(StringSchema, z.any().meta({ description: 'The key.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes a storage location in Amazon S3.' })
          .exactOptional(),
        Description: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateFpgaImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateFpgaImage: t.procedure
    .input(z.object({ Action: z.literal('CreateFpgaImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
