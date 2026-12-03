import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ResourceGroupName: v.intersect([
            ResourceGroupNameSchema,
            v.pipe(v.any(), v.description('The name of the resource group.')),
          ]),
          StartTime: v.intersect([
            StartTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
              ),
            ),
          ]),
          EndTime: v.intersect([
            EndTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
              ),
            ),
          ]),
          ComponentName: v.intersect([
            ComponentNameSchema,
            v.pipe(v.any(), v.description(' The name of the component. ')),
          ]),
        }),
      ),
    )
    .output(ListProblemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
