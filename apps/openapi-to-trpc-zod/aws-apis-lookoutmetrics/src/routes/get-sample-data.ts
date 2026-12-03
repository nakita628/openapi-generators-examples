import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArnSchema,
  FileFormatDescriptorSchema,
  GetSampleDataResponseSchema,
  HistoricalDataPathListSchema,
  TemplatedPathListSchema,
} from '../components'

const t = initTRPC.create()

export const GetSampleDataRouter = t.router({
  postGetSampleData: t.procedure
    .input(
      z.object({
        S3SourceConfig: z
          .object({
            RoleArn: z
              .intersection(
                ArnSchema,
                z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
              )
              .exactOptional(),
            TemplatedPathList: z
              .intersection(
                TemplatedPathListSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of strings containing the list of templated paths.',
                  }),
              )
              .exactOptional(),
            HistoricalDataPathList: z
              .intersection(
                HistoricalDataPathListSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of strings containing the historical set of data paths.',
                  }),
              )
              .exactOptional(),
            FileFormatDescriptor: FileFormatDescriptorSchema.exactOptional(),
          })
          .meta({
            description: 'Contains information about the source configuration in Amazon S3.',
          })
          .exactOptional(),
      }),
    )
    .output(GetSampleDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
