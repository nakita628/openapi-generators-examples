import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateUserHierarchyGroupResponseSchema,
  DescribeUserHierarchyGroupResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const userHierarchyGroupsRouter = t.router({
  putUserHierarchyGroupsInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          Name: Schema.String.annotate({
            description:
              'The name of the user hierarchy group. Must not be more than 100 characters.',
          }),
          ParentGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUserHierarchyGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserHierarchyGroupsInstanceIdHierarchyGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HierarchyGroupId: Schema.String,
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeUserHierarchyGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserHierarchyGroupsInstanceIdHierarchyGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HierarchyGroupId: Schema.String,
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHierarchyGroupsInstanceIdHierarchyGroupIdName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HierarchyGroupId: Schema.String,
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          Name: Schema.String.annotate({
            description: 'The name of the hierarchy group. Must not be more than 100 characters.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
