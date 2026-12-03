import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getDlnaProfileInfos: t.procedure.output(z.array(DeviceProfileInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDlnaProfiles: t.procedure.input(DeviceProfileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDlnaProfilesDefault: t.procedure.output(DeviceProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDlnaProfilesProfileId: t.procedure
    .input(z.object({ profileId: z.string().meta({ description: 'Profile Id.' }) }))
    .output(DeviceProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaProfilesProfileId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ description: 'Profile id.' }),
        AlbumArtPn: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the AlbumArtPn.' })
          .exactOptional(),
        CodecProfiles: z
          .array(CodecProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the CodecProfiles.' })
          .exactOptional(),
        ContainerProfiles: z
          .array(ContainerProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the ContainerProfiles.' })
          .exactOptional(),
        DirectPlayProfiles: z
          .array(DirectPlayProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the direct play profiles.' })
          .exactOptional(),
        EnableAlbumArtInDidl: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether EnableAlbumArtInDidl.' })
          .exactOptional(),
        EnableMSMediaReceiverRegistrar: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
          })
          .exactOptional(),
        EnableSingleAlbumArtLimit: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
          })
          .exactOptional(),
        EnableSingleSubtitleLimit: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
          })
          .exactOptional(),
        FriendlyName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the FriendlyName.' })
          .exactOptional(),
        Id: z.string().nullable().meta({ description: 'Gets or sets the Id.' }).exactOptional(),
        Identification: DeviceIdentificationSchema.exactOptional(),
        IgnoreTranscodeByteRangeRequests: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
          })
          .exactOptional(),
        Manufacturer: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the Manufacturer.' })
          .exactOptional(),
        ManufacturerUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ManufacturerUrl.' })
          .exactOptional(),
        MaxAlbumArtHeight: z
          .int32()
          .meta({ description: 'Gets or sets the MaxAlbumArtHeight.' })
          .exactOptional(),
        MaxAlbumArtWidth: z
          .int32()
          .meta({ description: 'Gets or sets the MaxAlbumArtWidth.' })
          .exactOptional(),
        MaxIconHeight: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxIconHeight.' })
          .exactOptional(),
        MaxIconWidth: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxIconWidth.' })
          .exactOptional(),
        MaxStaticBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxStaticBitrate.' })
          .exactOptional(),
        MaxStaticMusicBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxStaticMusicBitrate.' })
          .exactOptional(),
        MaxStreamingBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxStreamingBitrate.' })
          .exactOptional(),
        ModelDescription: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ModelDescription.' })
          .exactOptional(),
        ModelName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ModelName.' })
          .exactOptional(),
        ModelNumber: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ModelNumber.' })
          .exactOptional(),
        ModelUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ModelUrl.' })
          .exactOptional(),
        MusicStreamingTranscodingBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MusicStreamingTranscodingBitrate.' })
          .exactOptional(),
        Name: z.string().nullable().meta({ description: 'Gets or sets the Name.' }).exactOptional(),
        ProtocolInfo: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ProtocolInfo.' })
          .exactOptional(),
        RequiresPlainFolders: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether RequiresPlainFolders.' })
          .exactOptional(),
        RequiresPlainVideoItems: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether RequiresPlainVideoItems.' })
          .exactOptional(),
        ResponseProfiles: z
          .array(ResponseProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the ResponseProfiles.' })
          .exactOptional(),
        SerialNumber: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the SerialNumber.' })
          .exactOptional(),
        SonyAggregationFlags: z
          .string()
          .nullable()
          .meta({
            description:
              'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
          })
          .exactOptional(),
        SubtitleProfiles: z
          .array(SubtitleProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the SubtitleProfiles.' })
          .exactOptional(),
        SupportedMediaTypes: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the SupportedMediaTypes.' })
          .exactOptional(),
        TimelineOffsetSeconds: z
          .int32()
          .meta({ description: 'Gets or sets the TimelineOffsetSeconds.' })
          .exactOptional(),
        TranscodingProfiles: z
          .array(TranscodingProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the transcoding profiles.' })
          .exactOptional(),
        UserId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the UserId.' })
          .exactOptional(),
        XmlRootAttributes: z
          .array(XmlAttributeSchema)
          .nullable()
          .meta({ description: 'Gets or sets the XmlRootAttributes.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDlnaProfilesProfileId: t.procedure
    .input(z.object({ profileId: z.string().meta({ description: 'Profile id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaIconsFileName: t.procedure
    .input(z.object({ fileName: z.string().meta({ description: 'The icon filename.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManager: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManagerConnectionManager: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManagerConnectionManagerXml: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdConnectionManagerControl: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectory: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectoryContentDirectory: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectoryContentDirectoryXml: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdContentDirectoryControl: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrar: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdMediaReceiverRegistrarControl: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdDescription: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdDescriptionXml: t.procedure
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdIconsFileName: t.procedure
    .input(
      z.object({
        serverId: z.string().meta({ description: 'Server UUID.' }),
        fileName: z.string().meta({ description: 'The icon filename.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
