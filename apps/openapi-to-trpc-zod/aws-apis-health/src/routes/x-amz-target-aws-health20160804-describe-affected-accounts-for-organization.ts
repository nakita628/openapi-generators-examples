import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeAffectedAccountsForOrganizationResponseSchema,
  EventArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganization: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        eventArn: z.intersection(
          EventArnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
            }),
        ),
      }),
    )
    .output(DescribeAffectedAccountsForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
