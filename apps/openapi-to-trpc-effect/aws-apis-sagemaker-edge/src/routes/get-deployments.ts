import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeploymentsResultSchema } from '../components'

const t = initTRPC.create()

export const GetDeploymentsRouter = t.router({
  postGetDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({
            description:
              'The unique name of the device you want to get the configuration of active deployments from.',
          }),
          DeviceFleetName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({ description: 'The name of the fleet that the device belongs to.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDeploymentsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
