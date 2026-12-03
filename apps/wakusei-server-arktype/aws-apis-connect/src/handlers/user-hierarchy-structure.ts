import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      HierarchyStructure: type({
        'LevelOne?': type(HierarchyLevelUpdateSchema).and(
          type('unknown').describe('The update for level one.'),
        ),
        'LevelTwo?': type(HierarchyLevelUpdateSchema).and(
          type('unknown').describe('The update for level two.'),
        ),
        'LevelThree?': type(HierarchyLevelUpdateSchema).and(
          type('unknown').describe('The update for level three.'),
        ),
        'LevelFour?': type(HierarchyLevelUpdateSchema).and(
          type('unknown').describe('The update for level four.'),
        ),
        'LevelFive?': type(HierarchyLevelUpdateSchema).and(
          type('unknown').describe('The update for level five.'),
        ),
      }).describe('Contains information about the level hierarchy to update.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
