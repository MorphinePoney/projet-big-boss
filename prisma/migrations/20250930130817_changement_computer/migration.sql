/*
  Warnings:

  - Added the required column `ceoId` to the `Computer` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `computer` ADD COLUMN `ceoId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `Computer` ADD CONSTRAINT `Computer_ceoId_fkey` FOREIGN KEY (`ceoId`) REFERENCES `Ceo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
