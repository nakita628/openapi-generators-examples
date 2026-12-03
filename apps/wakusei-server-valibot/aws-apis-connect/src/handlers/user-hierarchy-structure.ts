import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeUserHierarchyStructureResponseSchema,
  HierarchyLevelUpdateSchema,
} from '../components'

export const getUserHierarchyStructureInstanceId = os
  .route({
    method: 'GET',
    path: '/user-hierarchy-structure/{InstanceId}',
    description: 'Describes the hierarchy structure of the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }))
  .output(DescribeUserHierarchyStructureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserHierarchyStructureInstanceId = os
  .route({
    method: 'POST',
    path: '/user-hierarchy-structure/{InstanceId}',
    description:
      'Updates the user hierarchy structure: add, remove, and rename user hierarchy levels.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
