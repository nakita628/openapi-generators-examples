import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeUserHierarchyStructureResponseSchema,
  HierarchyLevelUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const userHierarchyStructureRouter = t.router({
  getUserHierarchyStructureInstanceId: t.procedure
    .input(v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }))
    .output(DescribeUserHierarchyStructureResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHierarchyStructureInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        HierarchyStructure: v.pipe(
          v.partial(
            v.object({
              LevelOne: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level one.')),
              ]),
              LevelTwo: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level two.')),
              ]),
              LevelThree: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level three.')),
              ]),
              LevelFour: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level four.')),
              ]),
              LevelFive: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level five.')),
              ]),
            }),
          ),
          v.description('Contains information about the level hierarchy to update.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
