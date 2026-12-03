import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateRunnerResponseSchema,
  CreateRunnerSchema,
  RunnerFullSchema,
  RunnerHealthcheckSchema,
  RunnerSchema,
  RunnerSnapshotDtoSchema,
} from '../components'

const t = initTRPC.create()

export const runnersRouter = t.router({
  getRunners: t.procedure
    .input(v.partial(v.object({ regionId: v.string() })))
    .output(v.array(RunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunners: t.procedure
    .input(CreateRunnerSchema)
    .output(CreateRunnerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersMe: t.procedure.output(RunnerFullSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunnersBySandboxSandboxId: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersBySnapshotRef: t.procedure
    .input(v.object({ ref: v.string() }))
    .output(v.array(RunnerSnapshotDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRunnersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunnersIdFull: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRunnersIdScheduling: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRunnersIdDraining: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunnersHealthcheck: t.procedure.input(RunnerHealthcheckSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
