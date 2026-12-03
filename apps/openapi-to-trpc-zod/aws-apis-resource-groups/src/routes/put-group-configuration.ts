import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupConfigurationItemSchema, PutGroupConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const putGroupConfigurationRouter = t.router({
  postPutGroupConfiguration: t.procedure
    .input(
      z.object({
        Group: z
          .string()
          .regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          )
          .min(1)
          .max(1600)
          .meta({
            description:
              'The name or ARN of the resource group with the configuration that you want to update.',
          })
          .exactOptional(),
        Configuration: z
          .array(GroupConfigurationItemSchema)
          .max(2)
          .meta({
            description:
              '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(PutGroupConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
