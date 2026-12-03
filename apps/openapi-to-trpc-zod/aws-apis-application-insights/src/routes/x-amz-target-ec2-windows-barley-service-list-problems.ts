import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComponentNameSchema,
  EndTimeSchema,
  ListProblemsResponseSchema,
  ResourceGroupNameSchema,
  StartTimeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListProblemsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListProblems: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceGroupName: z
          .intersection(
            ResourceGroupNameSchema,
            z.any().meta({ description: 'The name of the resource group.' }),
          )
          .exactOptional(),
        StartTime: z
          .intersection(
            StartTimeSchema,
            z
              .any()
              .meta({
                description:
                  "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
              }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(
            EndTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
              }),
          )
          .exactOptional(),
        ComponentName: z
          .intersection(
            ComponentNameSchema,
            z.any().meta({ description: ' The name of the component. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProblemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
