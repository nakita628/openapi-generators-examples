import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetServiceGraphResultSchema } from '../components'

const t = initTRPC.create()

export const ServiceGraphRouter = t.router({
  postServiceGraph: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        StartTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start of the time frame for which to generate a graph.' }),
        EndTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end of the timeframe for which to generate a graph.' }),
        GroupName: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'The name of a group based on which you want to generate a graph.' })
          .exactOptional(),
        GroupARN: z
          .string()
          .min(1)
          .max(400)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
          })
          .exactOptional(),
      }),
    )
    .output(GetServiceGraphResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
