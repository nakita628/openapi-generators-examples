import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageTtlSecondsSchema, UpdateSignalingChannelOutputSchema } from '../components'

const t = initTRPC.create()

export const updateSignalingChannelRouter = t.router({
  postUpdateSignalingChannel: t.procedure
    .input(
      z.object({
        ChannelARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
          }),
        CurrentVersion: z
          .string()
          .regex(/[a-zA-Z0-9]+/)
          .min(1)
          .max(64)
          .meta({
            description: 'The current version of the signaling channel that you want to update.',
          }),
        SingleMasterConfiguration: z
          .object({
            MessageTtlSeconds: z
              .intersection(
                MessageTtlSecondsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The period of time a signaling channel retains undelivered messages before they are discarded.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSignalingChannelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
