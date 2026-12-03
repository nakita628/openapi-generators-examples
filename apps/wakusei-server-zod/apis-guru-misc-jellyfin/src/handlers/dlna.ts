import { os } from '@orpc/server'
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

export const getDlnaProfileInfos = os
  .route({
    method: 'GET',
    path: '/Dlna/ProfileInfos',
    tags: ['Dlna'],
    summary: 'Get profile infos.',
    successDescription: 'Device profile infos returned.',
  })
  .output(z.array(DeviceProfileInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaProfiles = os
  .route({
    method: 'POST',
    path: '/Dlna/Profiles',
    tags: ['Dlna'],
    summary: 'Creates a profile.',
    successStatus: 204,
    successDescription: 'Device profile created.',
  })
  .input(DeviceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaProfilesDefault = os
  .route({
    method: 'GET',
    path: '/Dlna/Profiles/Default',
    tags: ['Dlna'],
    summary: 'Gets the default profile.',
    successDescription: 'Default device profile returned.',
  })
  .output(DeviceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaProfilesProfileId = os
  .route({
    method: 'GET',
    path: '/Dlna/Profiles/{profileId}',
    tags: ['Dlna'],
    summary: 'Gets a single profile.',
    successDescription: 'Device profile returned.',
  })
  .input(z.object({ profileId: z.string().meta({ description: 'Profile Id.' }) }))
  .output(DeviceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaProfilesProfileId = os
  .route({
    method: 'POST',
    path: '/Dlna/Profiles/{profileId}',
    tags: ['Dlna'],
    summary: 'Updates a profile.',
    successStatus: 204,
    successDescription: 'Device profile updated.',
  })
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
        .meta({ description: 'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.' })
        .exactOptional(),
      EnableSingleSubtitleLimit: z
        .boolean()
        .meta({ description: 'Gets or sets a value indicating whether EnableSingleSubtitleLimit.' })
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
          description: 'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDlnaProfilesProfileId = os
  .route({
    method: 'DELETE',
    path: '/Dlna/Profiles/{profileId}',
    tags: ['Dlna'],
    summary: 'Deletes a profile.',
    successStatus: 204,
    successDescription: 'Device profile deleted.',
  })
  .input(z.object({ profileId: z.string().meta({ description: 'Profile id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaIconsFileName = os
  .route({
    method: 'GET',
    path: '/Dlna/icons/{fileName}',
    tags: ['DlnaServer'],
    summary: 'Gets a server icon.',
    successDescription: 'Request processed.',
  })
  .input(z.object({ fileName: z.string().meta({ description: 'The icon filename.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManager = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManagerConnectionManager = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManagerConnectionManagerXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdConnectionManagerControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/ConnectionManager/Control',
    tags: ['DlnaServer'],
    summary: 'Process a connection manager control request.',
    successDescription: 'Request processed.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectory = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectoryContentDirectory = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectoryContentDirectoryXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdContentDirectoryControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/ContentDirectory/Control',
    tags: ['DlnaServer'],
    summary: 'Process a content directory control request.',
    successDescription: 'Request processed.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrar = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdMediaReceiverRegistrarControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/Control',
    tags: ['DlnaServer'],
    summary: 'Process a media receiver registrar control request.',
    successDescription: 'Request processed.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdDescription = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/description',
    tags: ['DlnaServer'],
    summary: 'Get Description Xml.',
    successDescription: 'Description xml returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdDescriptionXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/description.xml',
    tags: ['DlnaServer'],
    summary: 'Get Description Xml.',
    successDescription: 'Description xml returned.',
  })
  .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdIconsFileName = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/icons/{fileName}',
    tags: ['DlnaServer'],
    summary: 'Gets a server icon.',
    successDescription: 'Request processed.',
  })
  .input(
    z.object({
      serverId: z.string().meta({ description: 'Server UUID.' }),
      fileName: z.string().meta({ description: 'The icon filename.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
