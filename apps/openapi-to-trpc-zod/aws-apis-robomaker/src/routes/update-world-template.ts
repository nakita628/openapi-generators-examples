import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { S3BucketSchema, S3KeySchema, UpdateWorldTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const updateWorldTemplateRouter = t.router({
  postUpdateWorldTemplate: t.procedure
    .input(
      z.object({
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (arn) of the world template to update.' }),
        name: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(255)
          .meta({ description: 'The name of the template.' })
          .exactOptional(),
        templateBody: z
          .string()
          .regex(/[\S\s]+/)
          .min(1)
          .max(262144)
          .meta({ description: 'The world template body.' })
          .exactOptional(),
        templateLocation: z
          .object({
            s3Bucket: z
              .intersection(
                S3BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket name.' }),
              )
              .exactOptional(),
            s3Key: z
              .intersection(
                S3KeySchema,
                z
                  .any()
                  .meta({ description: 'The list of S3 keys identifying the data source files.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a template location.' })
          .exactOptional(),
      }),
    )
    .output(UpdateWorldTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
