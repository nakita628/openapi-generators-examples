import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeUserHierarchyStructureResponseSchema,
  HierarchyLevelUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const userHierarchyStructureRouter = t.router({
  getUserHierarchyStructureInstanceId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100) }))
    .output(DescribeUserHierarchyStructureResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHierarchyStructureInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        HierarchyStructure: z
          .object({
            LevelOne: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level one.' }),
              )
              .exactOptional(),
            LevelTwo: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level two.' }),
              )
              .exactOptional(),
            LevelThree: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level three.' }),
              )
              .exactOptional(),
            LevelFour: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level four.' }),
              )
              .exactOptional(),
            LevelFive: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level five.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the level hierarchy to update.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
