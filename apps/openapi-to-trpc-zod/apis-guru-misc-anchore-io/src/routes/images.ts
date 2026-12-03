import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnchoreImageListSchema,
  ContentFilesResponseSchema,
  ContentJAVAPackageResponseSchema,
  ContentMalwareResponseSchema,
  ContentPackageResponseSchema,
  DeleteImageResponseListSchema,
  DeleteImageResponseSchema,
  FileContentSearchListSchema,
  ImageSourceSchema,
  MetadataResponseSchema,
  PolicyEvaluationListSchema,
  RetrievedFileListSchema,
  SecretSearchListSchema,
  VulnerabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure
    .input(
      z.object({
        history: z.boolean().exactOptional(),
        fulltag: z.string().exactOptional(),
        image_status: z.enum(['all', 'active', 'deleting']).default('active').exactOptional(),
        analysis_status: z
          .enum(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed'])
          .exactOptional(),
      }),
    )
    .output(AnchoreImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImages: t.procedure
    .input(
      z.object({
        force: z.boolean().exactOptional(),
        autosubscribe: z.boolean().exactOptional(),
        annotations: z
          .object({})
          .meta({
            description: 'Annotations to be associated with the added image in key/value form',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
          })
          .exactOptional(),
        digest: z
          .string()
          .meta({
            description:
              "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
          })
          .exactOptional(),
        dockerfile: z
          .string()
          .regex(/^[a-zA-Z0-9+\/=]+$/)
          .meta({
            description:
              "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
          })
          .exactOptional(),
        image_type: z
          .string()
          .meta({
            description:
              'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
          })
          .exactOptional(),
        source: ImageSourceSchema.exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
          })
          .exactOptional(),
      }),
    )
    .output(AnchoreImageListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImages: t.procedure
    .input(z.object({ imageDigests: z.array(z.string()), force: z.boolean().exactOptional() }))
    .output(DeleteImageResponseListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageId: t.procedure
    .input(z.object({ imageId: z.string() }))
    .output(AnchoreImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesByIdImageId: t.procedure
    .input(z.object({ imageId: z.string(), force: z.boolean().exactOptional() }))
    .output(DeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdCheck: t.procedure
    .input(
      z.object({
        imageId: z.string(),
        policyId: z.string().exactOptional(),
        tag: z.string(),
        detail: z.boolean().exactOptional(),
        history: z.boolean().exactOptional(),
      }),
    )
    .output(PolicyEvaluationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContent: t.procedure
    .input(z.object({ imageId: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentFiles: t.procedure
    .input(z.object({ imageId: z.string() }))
    .output(ContentFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentJava: t.procedure
    .input(z.object({ imageId: z.string() }))
    .output(ContentJAVAPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentCtype: t.procedure
    .input(z.object({ imageId: z.string(), ctype: z.string() }))
    .output(ContentPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdVuln: t.procedure
    .input(z.object({ imageId: z.string() }))
    .output(z.array(z.enum(['all', 'os', 'non-os'])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdVulnVtype: t.procedure
    .input(z.object({ imageId: z.string(), vtype: z.string() }))
    .output(VulnerabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigest: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(AnchoreImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesImageDigest: t.procedure
    .input(z.object({ imageDigest: z.string(), force: z.boolean().exactOptional() }))
    .output(DeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsFileContentSearch: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(FileContentSearchListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsRetrievedFiles: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(RetrievedFileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsSecretSearch: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(SecretSearchListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestCheck: t.procedure
    .input(
      z.object({
        imageDigest: z.string(),
        policyId: z.string().exactOptional(),
        tag: z.string(),
        detail: z.boolean().exactOptional(),
        history: z.boolean().exactOptional(),
        interactive: z.boolean().exactOptional(),
      }),
    )
    .output(PolicyEvaluationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContent: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentFiles: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(ContentFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentJava: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(ContentJAVAPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentMalware: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(ContentMalwareResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentCtype: t.procedure
    .input(z.object({ imageDigest: z.string(), ctype: z.string() }))
    .output(ContentPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestMetadata: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestMetadataMtype: t.procedure
    .input(z.object({ imageDigest: z.string(), mtype: z.string() }))
    .output(MetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestSbomsNative: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestVuln: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(z.array(z.enum(['all', 'os', 'non-os'])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestVulnVtype: t.procedure
    .input(
      z.object({
        imageDigest: z.string(),
        vtype: z.string(),
        force_refresh: z.boolean().exactOptional(),
        vendor_only: z.boolean().exactOptional(),
      }),
    )
    .output(VulnerabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
