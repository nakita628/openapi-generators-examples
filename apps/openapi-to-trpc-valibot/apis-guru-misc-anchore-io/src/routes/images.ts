import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        history: v.optional(v.boolean()),
        fulltag: v.optional(v.string()),
        image_status: v.optional(v.picklist(['all', 'active', 'deleting']), 'active'),
        analysis_status: v.optional(
          v.picklist(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed']),
        ),
      }),
    )
    .output(AnchoreImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImages: t.procedure
    .input(
      v.partial(
        v.object({
          force: v.boolean(),
          autosubscribe: v.boolean(),
          annotations: v.pipe(
            v.object({}),
            v.description('Annotations to be associated with the added image in key/value form'),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
            ),
          ),
          digest: v.pipe(
            v.string(),
            v.description(
              "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
            ),
          ),
          dockerfile: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9+\/=]+$/)),
            v.description(
              "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
            ),
          ),
          image_type: v.pipe(
            v.string(),
            v.description(
              'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
            ),
          ),
          source: ImageSourceSchema,
          tag: v.pipe(
            v.string(),
            v.description(
              "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
            ),
          ),
        }),
      ),
    )
    .output(AnchoreImageListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImages: t.procedure
    .input(v.object({ imageDigests: v.array(v.string()), force: v.optional(v.boolean()) }))
    .output(DeleteImageResponseListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageId: t.procedure
    .input(v.object({ imageId: v.string() }))
    .output(AnchoreImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesByIdImageId: t.procedure
    .input(v.object({ imageId: v.string(), force: v.optional(v.boolean()) }))
    .output(DeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdCheck: t.procedure
    .input(
      v.object({
        imageId: v.string(),
        policyId: v.optional(v.string()),
        tag: v.string(),
        detail: v.optional(v.boolean()),
        history: v.optional(v.boolean()),
      }),
    )
    .output(PolicyEvaluationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContent: t.procedure
    .input(v.object({ imageId: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentFiles: t.procedure
    .input(v.object({ imageId: v.string() }))
    .output(ContentFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentJava: t.procedure
    .input(v.object({ imageId: v.string() }))
    .output(ContentJAVAPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentCtype: t.procedure
    .input(v.object({ imageId: v.string(), ctype: v.string() }))
    .output(ContentPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdVuln: t.procedure
    .input(v.object({ imageId: v.string() }))
    .output(v.array(v.picklist(['all', 'os', 'non-os'])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdVulnVtype: t.procedure
    .input(v.object({ imageId: v.string(), vtype: v.string() }))
    .output(VulnerabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigest: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(AnchoreImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesImageDigest: t.procedure
    .input(v.object({ imageDigest: v.string(), force: v.optional(v.boolean()) }))
    .output(DeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsFileContentSearch: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(FileContentSearchListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsRetrievedFiles: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(RetrievedFileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsSecretSearch: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(SecretSearchListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestCheck: t.procedure
    .input(
      v.object({
        imageDigest: v.string(),
        policyId: v.optional(v.string()),
        tag: v.string(),
        detail: v.optional(v.boolean()),
        history: v.optional(v.boolean()),
        interactive: v.optional(v.boolean()),
      }),
    )
    .output(PolicyEvaluationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContent: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentFiles: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(ContentFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentJava: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(ContentJAVAPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentMalware: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(ContentMalwareResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentCtype: t.procedure
    .input(v.object({ imageDigest: v.string(), ctype: v.string() }))
    .output(ContentPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestMetadata: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestMetadataMtype: t.procedure
    .input(v.object({ imageDigest: v.string(), mtype: v.string() }))
    .output(MetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestSbomsNative: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestVuln: t.procedure
    .input(v.object({ imageDigest: v.string() }))
    .output(v.array(v.picklist(['all', 'os', 'non-os'])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestVulnVtype: t.procedure
    .input(
      v.object({
        imageDigest: v.string(),
        vtype: v.string(),
        force_refresh: v.optional(v.boolean()),
        vendor_only: v.optional(v.boolean()),
      }),
    )
    .output(VulnerabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
