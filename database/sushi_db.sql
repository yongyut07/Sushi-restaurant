-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 11, 2026 at 03:25 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sushi_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `food`
--

CREATE TABLE `food` (
  `id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `price` double NOT NULL,
  `image` varchar(191) DEFAULT NULL,
  `category` varchar(191) NOT NULL DEFAULT 'MAIN DISH'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `food`
--

INSERT INTO `food` (`id`, `name`, `price`, `image`, `category`) VALUES
(1, 'Salmon Sushi', 120, '/images/1.jpg', 'MAIN DISH'),
(2, 'Tuna Sushi', 110, '/images/2.jpg', 'MAIN DISH'),
(3, 'Ebi Sushi', 100, '/images/3.jpg', 'MAIN DISH'),
(4, 'Dragon Roll', 220, '/images/4.jpg', 'MAIN DISH'),
(5, 'Sashimi Set', 300, '/images/5.jpg', 'MAIN DISH'),
(6, 'Miso Soup', 50, '/images/7.jpg', 'MAIN DISH'),
(7, 'Takoyaki', 89, '/images/8.jpg', 'MAIN DISH'),
(8, 'Tempura Mori', 180, '/images/9.jpg', 'MAIN DISH'),
(9, 'Unagi Don', 350, '/images/10.jpg', 'MAIN DISH'),
(10, 'Gyoza', 95, '/images/11.jpg', 'MAIN DISH'),
(11, 'Salmon Aburi', 150, '/images/12.jpg', 'MAIN DISH'),
(12, 'California Roll', 190, '/images/14.jpg', 'MAIN DISH'),
(13, 'Edamame', 60, '/images/15.jpg', 'MAIN DISH'),
(14, 'Kani Salad', 120, '/images/16.jpg', 'MAIN DISH'),
(15, 'Tonkotsu Ramen', 185, '/images/17.jpg', 'MAIN DISH'),
(16, 'Beef Teriyaki', 240, '/images/18.jpg', 'MAIN DISH'),
(17, 'Chawanmushi', 75, '/images/19.jpg', 'MAIN DISH'),
(18, 'Salmon Don', 280, '/images/20.jpg', 'MAIN DISH'),
(19, 'Karaage', 110, '/images/21.jpg', 'MAIN DISH'),
(20, 'Yakitori Set', 155, '/images/22.jpg', 'MAIN DISH'),
(21, 'Ika Sugata Yaki', 210, '/images/23.jpg', 'MAIN DISH'),
(22, 'Saba Shioyaki', 165, '/images/24.jpg', 'MAIN DISH'),
(23, 'Zaru Soba', 130, '/images/25.jpg', 'MAIN DISH'),
(24, 'Katsudon', 175, '/images/26.jpg', 'MAIN DISH'),
(25, 'Agedashi Tofu', 85, '/images/29.jpg', 'MAIN DISH'),
(26, 'Matcha Ice Cream', 65, '/images/13.jpg', 'DESSERT'),
(27, 'Salmon Tartare', 230, '/images/28.jpg', 'DESSERT'),
(28, 'Daifuku Matcha', 45, '/images/31.jpg', 'DESSERT'),
(29, 'Mochi Ice Cream', 55, '/images/32.jpg', 'DESSERT'),
(30, 'Raindrop Cake', 85, '/images/33.jpg', 'DESSERT'),
(31, 'Hokkaido Milk Pudding', 75, '/images/34.jpg', 'DESSERT'),
(32, 'Taiyaki Red Bean', 60, '/images/35.jpg', 'DESSERT'),
(33, 'Honey Toast Matcha', 165, '/images/36.jpg', 'DESSERT'),
(34, 'Green Tea', 40, '/images/6.jpg', 'DRINKS'),
(35, 'Melon Soda', 55, '/images/30.jpg', 'DRINKS'),
(36, 'Iced Yuzu Soda', 75, '/images/37.jpg', 'DRINKS'),
(37, 'Japanese Beer', 120, '/images/38.jpg', 'DRINKS'),
(38, 'Sake House Cold', 180, '/images/39.jpg', 'DRINKS'),
(39, 'Sparkling Water', 35, '/images/40.jpg', 'DRINKS'),
(40, 'Genmaicha', 90, '/images/41.jpg', 'DRINKS');

-- --------------------------------------------------------

--
-- Table structure for table `order`
--

CREATE TABLE `order` (
  `id` int(11) NOT NULL,
  `items` varchar(191) NOT NULL,
  `total` double NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `customer` varchar(191) NOT NULL DEFAULT 'Guest'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order`
--

INSERT INTO `order` (`id`, `items`, `total`, `createdAt`, `customer`) VALUES
(1, '\"Salmon Sushi x3\"', 360, '2026-04-10 07:03:10.093', 'Anonymous'),
(2, '\"Salmon Sushi x4, Tuna Sushi x3, Ebi Sushi x2\"', 1010, '2026-04-10 07:04:50.175', 'Anonymous'),
(3, '\"Matcha Ice Cream x4\"', 260, '2026-04-10 07:32:06.045', 'Anonymous'),
(4, '\"Salmon Sushi x1, Tuna Sushi x1\"', 230, '2026-04-10 07:35:55.402', 'Anonymous'),
(5, '\"Salmon Sushi x1\"', 120, '2026-04-10 07:36:27.468', 'Anonymous'),
(6, '\"Salmon Sushi x1\"', 120, '2026-04-10 07:37:10.694', 'Anonymous'),
(7, '\"Salmon Sushi x1, Sashimi Set x2\"', 720, '2026-04-10 07:40:13.126', 'Anonymous'),
(8, '\"Miso Soup x1\"', 50, '2026-04-10 07:43:24.294', 'Anonymous'),
(9, '\"Salmon Sushi x1\"', 120, '2026-04-10 08:04:41.983', 'Anonymous'),
(10, '\"Tuna Sushi x2\"', 220, '2026-04-10 08:08:18.789', 'Anonymous'),
(11, '\"Salmon Sushi x1\"', 120, '2026-04-10 08:10:08.405', 'Anonymous'),
(12, '\"Salmon Sushi x1, Tuna Sushi x1, Ebi Sushi x4, Dragon Roll x1\"', 850, '2026-04-10 08:15:45.069', 'Anonymous'),
(13, '\"Salmon Sushi x1, Tuna Sushi x1\"', 230, '2026-04-10 08:21:52.859', 'Anonymous'),
(14, '\"Dragon Roll x2\"', 440, '2026-04-10 08:22:04.257', 'Anonymous'),
(15, '\"Ebi Sushi x3, Sashimi Set x1, Tempura Mori x1\"', 780, '2026-04-10 08:30:54.640', 'Anonymous'),
(16, '\"Tuna Sushi x1\"', 110, '2026-04-10 08:36:55.836', 'Anonymous'),
(17, '\"Salmon Sushi x3\"', 360, '2026-04-10 11:21:17.015', 'Anonymous'),
(18, '\"Salmon Sushi x2, Tuna Sushi x3\"', 570, '2026-04-10 11:47:05.092', 'Anonymous'),
(19, '\"Tuna Sushi x2, Ebi Sushi x2, Dragon Roll x1, Sashimi Set x1, Takoyaki x1, Miso Soup x1, Tempura Mori x1, Gyoza x1, Unagi Don x1, California Roll x1, Salmon Aburi x1, Edamame x1, Kani Salad x', 3734, '2026-04-10 14:07:55.969', 'Anonymous'),
(20, '\"Salmon Sushi x1\"', 120, '2026-04-11 00:46:39.180', 'Anonymous');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `food`
--
ALTER TABLE `food`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `order`
--
ALTER TABLE `order`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `food`
--
ALTER TABLE `food`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=122;

--
-- AUTO_INCREMENT for table `order`
--
ALTER TABLE `order`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
