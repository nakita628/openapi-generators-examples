import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CodecProfileSchema,
  ContainerProfileSchema,
  DeviceIdentificationSchema,
  DeviceProfileInfoSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  ResponseProfileSchema,
  SubtitleProfileSchema,
  TranscodingProfileSchema,
  XmlAttributeSchema,
} from '../components'

const t = initTRPC.create()

export const DlnaRouter = t.router({
  getDlnaProfileInfos: t.procedure.output(v.array(DeviceProfileInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDlnaProfiles: t.procedure.input(DeviceProfileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDlnaProfilesDefault: t.procedure.output(DeviceProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDlnaProfilesProfileId: t.procedure
    .input(v.object({ profileId: v.pipe(v.string(), v.description('Profile Id.')) }))
    .output(DeviceProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaProfilesProfileId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(v.string(), v.description('Profile id.')),
        AlbumArtPn: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the AlbumArtPn.')),
        ),
        CodecProfiles: v.optional(
          v.pipe(
            v.nullable(v.array(CodecProfileSchema)),
            v.description('Gets or sets the CodecProfiles.'),
          ),
        ),
        ContainerProfiles: v.optional(
          v.pipe(
            v.nullable(v.array(ContainerProfileSchema)),
            v.description('Gets or sets the ContainerProfiles.'),
          ),
        ),
        DirectPlayProfiles: v.optional(
          v.pipe(
            v.nullable(v.array(DirectPlayProfileSchema)),
            v.description('Gets or sets the direct play profiles.'),
          ),
        ),
        EnableAlbumArtInDidl: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether EnableAlbumArtInDidl.'),
          ),
        ),
        EnableMSMediaReceiverRegistrar: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
            ),
          ),
        ),
        EnableSingleAlbumArtLimit: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether EnableSingleAlbumArtLimit.'),
          ),
        ),
        EnableSingleSubtitleLimit: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether EnableSingleSubtitleLimit.'),
          ),
        ),
        FriendlyName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the FriendlyName.')),
        ),
        Id: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the Id.'))),
        Identification: v.optional(DeviceIdentificationSchema),
        IgnoreTranscodeByteRangeRequests: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
            ),
          ),
        ),
        Manufacturer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the Manufacturer.')),
        ),
        ManufacturerUrl: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the ManufacturerUrl.')),
        ),
        MaxAlbumArtHeight: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the MaxAlbumArtHeight.'),
          ),
        ),
        MaxAlbumArtWidth: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the MaxAlbumArtWidth.'),
          ),
        ),
        MaxIconHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the MaxIconHeight.'),
          ),
        ),
        MaxIconWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the MaxIconWidth.'),
          ),
        ),
        MaxStaticBitrate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the MaxStaticBitrate.'),
          ),
        ),
        MaxStaticMusicBitrate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the MaxStaticMusicBitrate.'),
          ),
        ),
        MaxStreamingBitrate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the MaxStreamingBitrate.'),
          ),
        ),
        ModelDescription: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelDescription.')),
        ),
        ModelName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelName.')),
        ),
        ModelNumber: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelNumber.')),
        ),
        ModelUrl: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelUrl.')),
        ),
        MusicStreamingTranscodingBitrate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the MusicStreamingTranscodingBitrate.'),
          ),
        ),
        Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the Name.'))),
        ProtocolInfo: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the ProtocolInfo.')),
        ),
        RequiresPlainFolders: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether RequiresPlainFolders.'),
          ),
        ),
        RequiresPlainVideoItems: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether RequiresPlainVideoItems.'),
          ),
        ),
        ResponseProfiles: v.optional(
          v.pipe(
            v.nullable(v.array(ResponseProfileSchema)),
            v.description('Gets or sets the ResponseProfiles.'),
          ),
        ),
        SerialNumber: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the SerialNumber.')),
        ),
        SonyAggregationFlags: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
            ),
          ),
        ),
        SubtitleProfiles: v.optional(
          v.pipe(
            v.nullable(v.array(SubtitleProfileSchema)),
            v.description('Gets or sets the SubtitleProfiles.'),
          ),
        ),
        SupportedMediaTypes: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the SupportedMediaTypes.')),
        ),
        TimelineOffsetSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the TimelineOffsetSeconds.'),
          ),
        ),
        TranscodingProfiles: v.optional(
          v.pipe(
            v.nullable(v.array(TranscodingProfileSchema)),
            v.description('Gets or sets the transcoding profiles.'),
          ),
        ),
        UserId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the UserId.')),
        ),
        XmlRootAttributes: v.optional(
          v.pipe(
            v.nullable(v.array(XmlAttributeSchema)),
            v.description('Gets or sets the XmlRootAttributes.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDlnaProfilesProfileId: t.procedure
    .input(v.object({ profileId: v.pipe(v.string(), v.description('Profile id.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaIconsFileName: t.procedure
    .input(v.object({ fileName: v.pipe(v.string(), v.description('The icon filename.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManager: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManagerConnectionManager: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManagerConnectionManagerXml: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdConnectionManagerControl: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectory: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectoryContentDirectory: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectoryContentDirectoryXml: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdContentDirectoryControl: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrar: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdMediaReceiverRegistrarControl: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdDescription: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdDescriptionXml: t.procedure
    .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdIconsFileName: t.procedure
    .input(
      v.object({
        serverId: v.pipe(v.string(), v.description('Server UUID.')),
        fileName: v.pipe(v.string(), v.description('The icon filename.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
