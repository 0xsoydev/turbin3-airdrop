import bs58 from 'bs58'
import fs from 'fs'

const base58PrivateKey = "5mLaRq18Gc6TqZcEgm74PCcfAAHX9nQ8YSyVUczejxEUE7t9D6mrn1cnERQrC9zipG6p6CsBFwLDwVkXZBA6iZz"

const wallet = bs58.decode(base58PrivateKey)
const walletArray = Array.from(wallet)

fs.writeFileSync('./Turbin3-wallet.json', JSON.stringify(walletArray))
console.log('Turbin3-wallet.json created successfully!')
