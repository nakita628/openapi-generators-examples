import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDeploymentsResultSchema } from '../components'

const t = initTRPC.create()

export const GetDeploymentsRouter = t.router({
  postGetDeployments: t.procedure
    .input(
      v.object({
        DeviceName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description(
            'The unique name of the device you want to get the configuration of active deployments from.',
          ),
        ),
        DeviceFleetName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the fleet that the device belongs to.'),
        ),
      }),
    )
    .output(GetDeploymentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
