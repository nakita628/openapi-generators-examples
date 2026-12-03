import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  ThemeBackgroundFillsSchema,
  ThemeColorsSchema,
  ThemeCustomColorsSchema,
  ThemeEffectMapSchema,
  ThemeFillsSchema,
  ThemeFontsSchema,
  ThemeIntensitySchema,
  ThemeLineMapSchema,
  ThemeThemesDetailsSchema,
  ThemeThemesSchema,
} from '../components'

const t = initTRPC.create()

export const ThemesRouter = t.router({
  getThemesBackgroundFillsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ThemeBackgroundFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesChildObjectsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(ChildObjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesColorsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ThemeColorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesCustomColorsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ThemeCustomColorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesDetailsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ThemeThemesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesEffectMapId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ThemeEffectMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesFillsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ThemeFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesFontsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ThemeFontsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesIntensity: t.procedure.output(z.array(ThemeIntensitySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getThemesIntensityTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(ThemeIntensitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesIntensityId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(ThemeIntensitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesLineMapId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ThemeLineMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesOpenOfficeXmlId: t.procedure
    .input(z.object({ id: z.uuid(), updated: z.boolean().default(true).exactOptional() }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThemesOpenOfficeXmlId: t.procedure
    .input(
      z.object({
        id: z.string(),
        openOfficeXml: z.string().nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesSvgId: t.procedure
    .input(z.object({ id: z.uuid(), use_cache: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesId: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    )
    .output(ThemeThemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
