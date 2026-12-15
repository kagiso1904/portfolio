import {describe,expect,it} from 'vitest'
import {defaultProfile,validateProfile,translations} from './data'
describe('portfolio content',()=>{
 it('uses unique project slugs',()=>expect(new Set(defaultProfile.projects.map(p=>p.slug)).size).toBe(defaultProfile.projects.length))
 it('validates profile schema',()=>expect(validateProfile(defaultProfile)).toBe(true))
 it('rejects invalid profile',()=>expect(validateProfile({projects:[]})).toBe(false))
 it('has matching English and Afrikaans UI keys',()=>expect(Object.keys(translations.en).sort()).toEqual(Object.keys(translations.af).sort()))
})
