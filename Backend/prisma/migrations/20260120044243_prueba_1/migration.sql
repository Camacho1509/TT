/*
  Warnings:

  - The primary key for the `administrador` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_admin` on the `administrador` table. All the data in the column will be lost.
  - Added the required column `id_admina` to the `administrador` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `administrador` DROP PRIMARY KEY,
    DROP COLUMN `id_admin`,
    ADD COLUMN `id_admina` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`id_admina`);
