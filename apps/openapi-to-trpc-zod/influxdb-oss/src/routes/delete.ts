import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const deleteRouter = t.router({
  postDelete: t.procedure
    .input(
      z.object({
        org: z.string().meta({ description: 'The organization name or ID.' }).exactOptional(),
        bucket: z.string().meta({ description: 'The bucket name or ID.' }).exactOptional(),
        orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
        bucketID: z.string().meta({ description: 'The bucket ID.' }).exactOptional(),
        start: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe earliest time to delete from.\n',
          }),
        stop: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe latest time to delete from.\n',
          }),
        predicate: z
          .string()
          .meta({
            description:
              'An expression in [delete predicate syntax](https://docs.influxdata.com/influxdb/latest/reference/syntax/delete-predicate/).\n',
            examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
