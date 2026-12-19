# Security Spec — Admin-Only PZE Media Management

## 1. Data Invariants
1. **Public Read / Admin-Only Write on Media**: Anyone visiting the website may read `portfolioPhotos`, `featuredLocationPhotos`, and `clientLogos`. Only a verified Admin (`pridezenithenterprises@gmail.com` with `email_verified == true`, or a UID listed in `/admins/{uid}`) may create, update, or delete any media document.
2. **Strict Schema & No Shadow Fields**: Every write must pass `isValid[Entity]()` validating exact allowed keys, types, size limits, category allowlist, and safe `https://` or base64 raster `data:image/...` image URLs (raw SVGs and `javascript:` URLs are blocked).
3. **Immutable Ownership & Server Timestamps**: `createdBy`, `createdAt`, and `locationId` cannot be changed after creation. Timestamps must equal `request.time`.
4. **No Self-Assigned Admin Access**: Only the verified root admin (`pridezenithenterprises@gmail.com`) may read the admin list or create/update/delete `/admins/{adminUid}` documents. Non-admins can never inspect other admin records or elevate their own privileges.
5. **Path ID Safety**: Single-document operations enforce `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).

## 2. The "Dirty Dozen" Attack Payloads (All Must Be Denied)
1. Unauthenticated `create` to `/portfolioPhotos/p1` -> **DENIED**
2. Authenticated non-admin Google user `create` to `/portfolioPhotos/p1` -> **DENIED**
3. Unverified email spoofing `pridezenithenterprises@gmail.com` (`email_verified: false`) `create` to `/portfolioPhotos/p1` -> **DENIED**
4. Non-admin `create` to `/admins/{theirUid}` trying to become admin -> **DENIED**
5. Non-admin `list` on `/admins` trying to enumerate admin emails -> **DENIED**
6. Admin `create` to `/portfolioPhotos/p1` with extra ghost field `isVerified: true` -> **DENIED**
7. Admin `create` to `/portfolioPhotos/p1` with `imageUrl: "javascript:alert(1)"` -> **DENIED**
8. Admin `create` to `/portfolioPhotos/p1` with `imageUrl: "data:image/svg+xml;base64,PHN2Zz4="` -> **DENIED**
9. Admin `create` to `/portfolioPhotos/p1` with spoofed `createdBy: "other-uid"` -> **DENIED**
10. Admin `create` to `/portfolioPhotos/p1` with client-forged `createdAt` not equal to `request.time` -> **DENIED**
11. Admin `create` to `/featuredLocationPhotos/loc-1` with mismatched `locationId: "loc-2"` -> **DENIED**
12. Admin `create` to `/clientLogos/bad$id%20name` with invalid document ID characters -> **DENIED**
