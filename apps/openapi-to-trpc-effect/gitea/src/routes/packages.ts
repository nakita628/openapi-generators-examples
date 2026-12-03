import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PackageFileSchema, PackageSchema } from '../components'

const t = initTRPC.create()

export const packagesRouter = t.router({
  getPackagesOwner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(
            Schema.Literals([
              'alpine',
              'arch',
              'cargo',
              'chef',
              'composer',
              'conan',
              'conda',
              'container',
              'cran',
              'debian',
              'generic',
              'go',
              'helm',
              'maven',
              'npm',
              'nuget',
              'pub',
              'pypi',
              'rpm',
              'rubygems',
              'swift',
              'terraform',
              'terraform-module',
              'vagrant',
            ]),
          ),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PackageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PackageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesOwnerTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesOwnerTypeNameLinkRepoName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          repo_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesOwnerTypeNameUnlink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesOwnerTypeNameVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameVersionFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PackageFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
