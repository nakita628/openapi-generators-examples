import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          S3SourceConfig: v.pipe(
            v.partial(
              v.object({
                RoleArn: v.intersect([
                  ArnSchema,
                  v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
                ]),
                TemplatedPathList: v.intersect([
                  TemplatedPathListSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of strings containing the list of templated paths.'),
                  ),
                ]),
                HistoricalDataPathList: v.intersect([
                  HistoricalDataPathListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of strings containing the historical set of data paths.',
                    ),
                  ),
                ]),
                FileFormatDescriptor: FileFormatDescriptorSchema,
              }),
            ),
            v.description('Contains information about the source configuration in Amazon S3.'),
          ),
        }),
      ),
    )
    .output(GetSampleDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
