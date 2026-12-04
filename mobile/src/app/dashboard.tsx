
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../constants/theme';

const services = [
    { icon: '💳', title: 'My Bills', subtitle: 'View maintenance' },
    { icon: '📝', title: 'Complaints', subtitle: 'Raise an issue' },
    { icon: '🏢', title: 'Amenities', subtitle: 'Book facilities' },
    { icon: '📢', title: 'Notices', subtitle: 'Latest updates' },
    { icon: '🚗', title: 'Visitors', subtitle: 'Manage visitors' },
    { icon: '👤', title: 'My Profile', subtitle: 'Personal details' },
];

export default function DashboardScreen() {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Good morning,</Text>
                        <Text style={styles.name}>Priyanshi 👋</Text>
                    </View>
                    <TouchableOpacity style={styles.notification}>
                        <Text style={styles.notificationIcon}>🔔</Text>
                        <View style={styles.notificationDot} />
                    </TouchableOpacity>
                </View>

                <View style={styles.residenceCard}>
                    <Text style={styles.cardLabel}>YOUR RESIDENCE</Text>
                    <Text style={styles.societyName}>Sunrise Residency</Text>
                    <Text style={styles.flatDetails}>Tower A  •  Flat 302</Text>
                    <View style={styles.residenceFooter}>
                        <Text style={styles.residenceFooterText}>Resident Account</Text>
                        <Text style={styles.residenceFooterText}>Ahmedabad</Text>
                    </View>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Account Overview</Text>
                    <Text style={styles.viewAll}>View details</Text>
                </View>

                <View style={styles.overviewRow}>
                    <View style={styles.overviewCard}>
                        <Text style={styles.overviewIcon}>💰</Text>
                        <Text style={styles.overviewAmount}>₹2,500</Text>
                        <Text style={styles.overviewLabel}>Maintenance Due</Text>
                        <Text style={styles.dueStatus}>Payment pending</Text>
                    </View>

                    <View style={styles.overviewCard}>
                        <Text style={styles.overviewIcon}>📋</Text>
                        <Text style={styles.overviewAmount}>02</Text>
                        <Text style={styles.overviewLabel}>Open Complaints</Text>
                        <Text style={styles.openStatus}>Being reviewed</Text>
                    </View>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Quick Services</Text>
                </View>

                <View style={styles.servicesGrid}>
                    {services.map((service) => (
                        <TouchableOpacity
                            key={service.title}
                            style={styles.serviceCard}
                            activeOpacity={0.75}
                        >
                            <Text style={styles.serviceIcon}>{service.icon}</Text>
                            <Text style={styles.serviceTitle}>{service.title}</Text>
                            <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Latest Notices</Text>
                    <Text style={styles.viewAll}>See all</Text>
                </View>

                <View style={styles.noticeCard}>
                    <View style={styles.noticeIcon}>
                        <Text>📢</Text>
                    </View>
                    <View style={styles.noticeContent}>
                        <Text style={styles.noticeTitle}>Monthly Maintenance Reminder</Text>
                        <Text style={styles.noticeDescription}>
                            Please complete your monthly maintenance payment.
                        </Text>
                        <Text style={styles.noticeDate}>Today • Society Admin</Text>
                    </View>
                </View>

                <View style={styles.noticeCard}>
                    <View style={styles.noticeIcon}>
                        <Text>🔧</Text>
                    </View>
                    <View style={styles.noticeContent}>
                        <Text style={styles.noticeTitle}>Water Tank Cleaning</Text>
                        <Text style={styles.noticeDescription}>
                            Water supply may be interrupted during scheduled cleaning.
                        </Text>
                        <Text style={styles.noticeDate}>Yesterday • Society Admin</Text>
                    </View>
                </View>

                <View style={{ height: 30 }} />
            </ScrollView>

            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navActiveIcon}>⌂</Text>
                    <Text style={styles.navActiveText}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIcon}>▣</Text>
                    <Text style={styles.navText}>Bills</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIcon}>▦</Text>
                    <Text style={styles.navText}>Booking</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIcon}>♧</Text>
                    <Text style={styles.navText}>Notices</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIcon}>●</Text>
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingHorizontal: 22,
        paddingTop: 20,
        paddingBottom: 22,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    greeting: {
        fontSize: 14,
        color: Colors.muted,
    },
    name: {
        fontSize: 25,
        fontWeight: 'bold',
        color: Colors.text,
        marginTop: 4,
    },
    notification: {
        width: 46,
        height: 46,
        borderRadius: 15,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notificationIcon: {
        fontSize: 21,
    },
    notificationDot: {
        position: 'absolute',
        top: 10,
        right: 11,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.danger,
    },
    residenceCard: {
        marginHorizontal: 20,
        padding: 21,
        borderRadius: 20,
        backgroundColor: Colors.blue[600],
    },
    cardLabel: {
        color: '#dce5ff',
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 1.2,
    },
    societyName: {
        color: Colors.white,
        fontSize: 23,
        fontWeight: 'bold',
        marginTop: 12,
    },
    flatDetails: {
        color: '#e1e8ff',
        fontSize: 14,
        marginTop: 6,
    },
    residenceFooter: {
        borderTopWidth: 1,
        borderTopColor: '#ffffff45',
        marginTop: 20,
        paddingTop: 13,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    residenceFooterText: {
        color: Colors.white,
        fontSize: 12,
    },
    sectionHeader: {
        marginHorizontal: 22,
        marginTop: 27,
        marginBottom: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
    },
    viewAll: {
        fontSize: 12,
        color: Colors.blue[600],
        fontWeight: '600',
    },
    overviewRow: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 12,
    },
    overviewCard: {
        flex: 1,
        backgroundColor: Colors.white,
        padding: 15,
        borderRadius: 17,
    },
    overviewIcon: {
        fontSize: 23,
        marginBottom: 12,
    },
    overviewAmount: {
        fontSize: 21,
        fontWeight: 'bold',
        color: Colors.text,
    },
    overviewLabel: {
        fontSize: 12,
        color: Colors.muted,
        marginTop: 5,
    },
    dueStatus: {
        color: Colors.danger,
        fontSize: 10,
        marginTop: 9,
    },
    openStatus: {
        color: Colors.blue[600],
        fontSize: 10,
        marginTop: 9,
    },
    servicesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        gap: 12,
    },
    serviceCard: {
        width: '47.5%',
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 15,
    },
    serviceIcon: {
        fontSize: 27,
        marginBottom: 12,
    },
    serviceTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.text,
    },
    serviceSubtitle: {
        fontSize: 11,
        color: Colors.muted,
        marginTop: 5,
    },
    noticeCard: {
        marginHorizontal: 20,
        marginBottom: 12,
        padding: 14,
        borderRadius: 16,
        backgroundColor: Colors.white,
        flexDirection: 'row',
        gap: 12,
    },
    noticeIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: Colors.blue[50],
        alignItems: 'center',
        justifyContent: 'center',
    },
    noticeContent: {
        flex: 1,
    },
    noticeTitle: {
        color: Colors.text,
        fontSize: 13,
        fontWeight: 'bold',
    },
    noticeDescription: {
        color: Colors.muted,
        fontSize: 11,
        marginTop: 5,
        lineHeight: 17,
    },
    noticeDate: {
        color: Colors.blue[600],
        fontSize: 10,
        marginTop: 8,
    },
    bottomNav: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        paddingTop: 12,
        paddingBottom: 20,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
        justifyContent: 'space-around',
    },
    navItem: {
        alignItems: 'center',
        gap: 4,
    },
    navActiveIcon: {
        color: Colors.blue[600],
        fontSize: 23,
    },
    navIcon: {
        color: Colors.muted,
        fontSize: 21,
    },
    navActiveText: {
        color: Colors.blue[600],
        fontSize: 10,
        fontWeight: 'bold',
    },
    navText: {
        color: Colors.muted,
        fontSize: 10,
    },
});
